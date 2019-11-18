/**
* Class FormVersionsWindow extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormWindow = Backbone.View.extend({
        el: '#modal-form',
        template: _.template( ($('#form-modal-group-tpl').html() || '') ),
        events: {
            'submit #form-modal-all': 'onSubmit',
            'click .cancel-action': 'onModalDestroy'
		},
        parameters: {
            data: {},
            title: '',
            dataFilter: {},
            groups: []
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            // extends attributtes
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters );
            }

            // Init attributes
            this.$formModal = this.$('#form-modal-all');

            // Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // Collections

            this.formQuestionGroup = new app.FormQuestionGroupsList;
        },

        /*
        * Render View Element
        */
        render: function() {
            this.$el.find('.modal-title').html(this.parameters.title);
            this.$el.find('.content-modal').html(this.template(this.model.toJSON()));
            this.$el.modal("show").removeAttr('tabindex');

            // render editor
            ReactDOM.render(React.createElement(SimpleEditor, {
                content: this.model,
                formCreate: this.$formModal,
                nameField: "nombre_grupo_pregunta_encuesta",
                minHeight: 50,
                value: this.model.get('nombre_grupo_pregunta_encuesta'),
                column: "col-md-12",
                previewHide: true,
                required: true
            }, null), document.getElementById('title-question-group'));

            // render editor
            ReactDOM.render(React.createElement(SimpleEditor, {
                content: this.model,
                formCreate: this.$formModal,
                nameField: "desc_grupo_pregunta_encuesta",
                value: this.model.get('desc_grupo_pregunta_encuesta'),
                column: "col-md-12",
                previewHide: true
            }, null), document.getElementById('description-question-group'));

            return this;
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if( typeof(window.initComponent.autosizeTrigger) == 'function'){
                window.initComponent.autosizeTrigger();
            }
        },

        /*
        * Submit data
        */
        onSubmit: function (e) {
            e.preventDefault();
            window.Misc.setSpinner( this.$el );

            var _this = this,
                data = window.Misc.formToJson( this.$formModal ),
                group = 0, attributes = {},
                collectionDemo = new (Backbone.Collection.extend({}));

            group = group + 1;
            _.extend(attributes, this.parameters.data, data);

            if (!attributes.update) {
                this.model.save(attributes, {
                    wait: true, type: 'POST', success: function (model, resp) {

                        // var view = app.FormGroup({
                        //    model: this.model,
                        //    collection: this.formQuestionGroup,
                        // });
                        //
                        // this.formQuestionGroup.add(this.model);

                        // complete proccess

                        window.Misc.removeSpinner({
                            'wrap': _this.$el,
                            'direct': false
                        });

                        _this.$el.modal().off();
                        _this.$el.modal('hide');

                        // response success or error

                        var type = resp.success ? 'success' : 'alert',
                            text = resp.success ?
                                (resp.message !== undefined ? resp.message : '...')
                                : resp.errors;

                        if (_.isObject(resp.errors)) {

                            var listError = '<ul>';

                            $.each(resp.errors, function (field, item) {
                                listError += '<li>' + item[0] + '</li>';
                            });
                            listError += '</ul>';

                            text = listError;
                        }

                        var config = {
                            'text': text,
                            'type': type
                        }
                        confCrop = _.extend({}, _this.configAlert, config);

                        //complete proccess

                        if (resp.success !== undefined) {
                            if (resp.success) {
                                window.Misc.showAlertBox(confCrop);
                            } else {
                                window.Misc.showAlertBox(confCrop);
                            }
                        }
                    }
                });
            }

                // this.parameters.groups.push(group);
                // group = this.parameters.groups.length;

                // this.group = new app.FormGroup({
                //    model: this.model,
                //    collection: collectionDemo,
                //    parameters: {
                //        page: this.parameters.page,
                //        data: data,
                //        group: group,
                //    }
                // });
                //
                // collectionDemo.add(this.model);

            // if(this.model.id){
            //
            //     this.model.save(data, {wait: true,
            //         success: function (model, resp) {
            //             // complete proccess
            //             window.Misc.removeSpinner({
            //                 'wrap': _this.$el,
            //                 'direct': false
            //             });
            //
            //             _this.$el.modal().off();
            //             _this.$el.modal('hide');
            //
            //             // response success or error
            //             var type = resp.success ? 'success' : 'alert',
            //                 text = resp.success ?
            //                     (resp.message !== undefined ? resp.message : '...')
            //                     : resp.errors;
            //
            //             if( _.isObject( resp.errors ) ){
            //
            //                 var listError = '<ul>';
            //
            //                 $.each(resp.errors, function(field, item) {
            //                      listError += '<li>'+ item[0] +'</li>';
            //                 });
            //                 listError += '</ul>';
            //
            //                 text = listError;
            //             }
            //
            //             var config = {
            //                 'text': text,
            //                 'type': type
            //             }
            //             confCrop =  _.extend({}, _this.configAlert, config);
            //
            //             //complete proccess
            //             if( resp.success !== undefined ){
            //                 if( resp.success ){
            //                     window.Misc.showAlertBox( confCrop );
            //                 }else{
            //                     window.Misc.showAlertBox( confCrop );
            //                 }
            //             }
            //         }
            //     });
            // }else{
            //
            //     this.collection.create(data, {wait: true, reset: true,
            //         success: function (model, resp) {
            //             // complete proccess
            //             window.Misc.removeSpinner({
            //                 'wrap': _this.$el,
            //                 'direct': false
            //             });
            //
            //             _this.$el.modal().off();
            //             _this.$el.modal('hide');
            //
            //             // response success or error
            //             var type = resp.success ? 'success' : 'alert',
            //                 text = resp.success ?
            //                     (resp.message !== undefined ? resp.message : '...')
            //                     : resp.errors;
            //
            //             if( _.isObject( resp.errors ) ){
            //
            //                 var listError = '<ul>';
            //
            //                 $.each(resp.errors, function(field, item) {
            //                     listError += '<li>'+ item[0] +'</li>';
            //                 });
            //                 listError += '</ul>';
            //
            //                 text = listError;
            //             }
            //
            //             var config = {
            //                 'text': text,
            //                 'type': type
            //             }
            //             confCrop = _.extend({}, _this.configAlert, config);
            //
            //             //complete proccess
            //             if( resp.success !== undefined ){
            //                 if( resp.success ){
            //                     window.Misc.showAlertBox( confCrop );
            //                 }else{
            //                     window.Misc.showAlertBox( confCrop );
            //                 }
            //             }
            //         }
            //     });
            // }
        },

        onModalDestroy: function (e){
            this.$el.modal().off();
        },
   });

})(jQuery, this, this.document);
