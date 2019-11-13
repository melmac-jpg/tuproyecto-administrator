/**
 * Class FormGroup extends of Backbone View
 * @author TuProyecto || Desarrollador : @backend01
 * @link http://TuProyecto.com
 */

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {
    app.FormGroup = Backbone.View.extend({
        el: '#pagination',
        templateActions: _.template( $('#actions-group-tpl').html() || ''),
        templateGroup: _.template( $('#container-group-tpl').html() || ''),
        events: {

        },
        parameters: {
            //
        },

        /**
         * Constructor Method
         */
        initialize: function(opts){
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ) {
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner );
            this.listenTo( this.collection, 'sync', this.responseServer );

        },

        /*
             * Render View Element
            */
        render: function() {
            var attributes = {};
            $.extend(attributes, this.parameters);
            this.$el.find('.page_' + attributes.page).html(this.templateActions( attributes ));
        },

        /**
         * Fires before of run render function
         */
        beforeRender: function () {
            //
        },

        afterRender: function () {
            this.ready();
        },

        /**
         * fires libraries js
         */
        ready: function () {
            var _this = this;

            if( typeof window.initComponent.colorpickerTrigger == 'function' ){
                window.initComponent.colorpickerTrigger();
            }

            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }

            if(typeof window.initComponent.select2Trigger == 'function' ){
                window.initComponent.select2Trigger();
            }

            // input mask
            this.$(":input").inputmask();
        },

        addOne: function(model) {
           var page = this.parameters.page,
                attributes = {};

           $.extend(attributes, this.parameters);
           attributes.editable = true;

           this.$el.find('#page_' + page).children('.container-group').append(this.templateGroup( attributes ));

           // Item groups

            this.groupItem = new app.FormGroupItem({
                el: '#pagination',
                model: model,
                parameters: {
                    page: page,
                    group: attributes.group
                }
            });

            this.groupItem.render();
        },

        addAll: function() {
            console.log('Reset');
        },

        loadSpinner: function() {
            console.log('Load Spinner');
        },

        responseServer: function(model, resp, opts) {
            console.log('Response server');
        }
    });
})(jQuery, this, this.document);
