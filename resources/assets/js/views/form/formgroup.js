/**
 * Class FormGroup extends of Backbone View
 * @author TuProyecto || Desarrollador : @backend01
 * @link http://TuProyecto.com
 */

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {
    app.FormGroup = Backbone.View.extend({
        templateActions: _.template( $('#actions-question-tpl').html() || ''),
        events: {
            'click #add-group-q': 'onCreateGroup'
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

        onCreateGroup: function (e) {
            e.preventDefault();

            // console.log($(e.target).attr('data-page'));
            //
            // this.$el.find('.page_group_' + this.parameters.page).html('Prueba ' + this.parameters.page);
        }
    });
})(jQuery, this, this.document);
